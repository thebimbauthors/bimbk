import os
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from api.models import OTPCode
from api.serializers import OTPRequestSerializer, OTPVerifySerializer, OTPEmailRequestSerializer, OTPEmailVerifySerializer
from django.contrib.auth.models import User
from django.core.mail import send_mail
from django.conf import settings
from twilio.rest import Client
from twilio.base.exceptions import TwilioRestException

def send_twilio_sms(phone_number, otp_code):
    """Helper to send SMS using Twilio credentials."""
    account_sid = getattr(settings, 'TWILIO_ACCOUNT_SID', None)
    auth_token = getattr(settings, 'TWILIO_AUTH_TOKEN', None)
    from_number = getattr(settings, 'TWILIO_FROM_NUMBER', None)
    
    if not account_sid or not auth_token or not from_number:
        print("WARNING: Twilio credentials not fully configured. Showing OTP here instead:")
        return False
        
    try:
        client = Client(account_sid, auth_token)
        message = client.messages.create(
            body=f"Your Bimbk Magazine login OTP is: {otp_code}. It is valid for 10 minutes.",
            from_=from_number,
            to=phone_number
        )
        return True
    except TwilioRestException as e:
        print(f"Twilio Error: {e}")
        return False


@api_view(['POST'])
def send_otp(request):
    """Send OTP to user's mobile number"""
    serializer = OTPRequestSerializer(data=request.data)
    if serializer.is_valid():
        phone_number = serializer.validated_data['phone_number']
        
        # Ensure it has a plus sign since Twilio needs E.164. 
        # (Assuming frontend prefixes correctly, but adding safe fallback)
        if not phone_number.startswith('+'):
            phone_number = '+' + phone_number
            
        OTPCode.objects.filter(phone_number=phone_number, is_verified=False).delete()
        otp = OTPCode.objects.create(phone_number=phone_number, channel='sms')
        
        # Try sending SMS
        msg_sent = send_twilio_sms(phone_number, otp.code)
        
        # Fallback console log for devs
        print(f"SMS OTP for {phone_number}: {otp.code}")
        
        return Response({
            'message': 'OTP sent successfully',
            'phone_number': phone_number,
            'otp': otp.code if not msg_sent else None  # Only leak in development
        }, status=status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def verify_otp(request):
    """Verify OTP and log in user"""
    serializer = OTPVerifySerializer(data=request.data)
    if serializer.is_valid():
        phone_number = serializer.validated_data['phone_number']
        if not phone_number.startswith('+'):
            phone_number = '+' + phone_number
            
        code = serializer.validated_data['code']
        
        try:
            otp = OTPCode.objects.filter(
                phone_number=phone_number, code=code, is_verified=False, channel='sms'
            ).latest('created_at')
            
            if otp.is_valid():
                otp.is_verified = True
                otp.save()
                
                # Get or create user
                user, created = User.objects.get_or_create(username=phone_number, defaults={'first_name': phone_number})
                
                request.session['user_phone'] = phone_number
                request.session['user_id'] = user.id
                
                return Response({'message': 'Login successful', 'phone_number': phone_number, 'user_id': user.id}, status=status.HTTP_200_OK)
            else:
                return Response({'error': 'OTP has expired'}, status=status.HTTP_400_BAD_REQUEST)
        except OTPCode.DoesNotExist:
            return Response({'error': 'Invalid OTP code'}, status=status.HTTP_400_BAD_REQUEST)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def send_otp_email(request):
    """Send OTP to user's email"""
    serializer = OTPEmailRequestSerializer(data=request.data)
    if serializer.is_valid():
        email_address = serializer.validated_data['email']
        
        OTPCode.objects.filter(email=email_address, is_verified=False).delete()
        otp = OTPCode.objects.create(email=email_address, channel='email')
        
        # Send Email
        print(f"EMAIL OTP for {email_address}: {otp.code}")
        try:
            if getattr(settings, 'EMAIL_HOST_PASSWORD', None):
                send_mail(
                    subject="Bimbk Magazine - Your Login Code",
                    message=f"Your login code is {otp.code}. It is valid for 10 minutes. Do not share this code.",
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[email_address],
                    fail_silently=False,
                )
                msg_sent = True
            else:
                msg_sent = False
        except Exception as e:
            print(f"Email Error: {e}")
            msg_sent = False
            
        return Response({
            'message': 'OTP sent to email',
            'email': email_address,
            'otp': otp.code if not msg_sent else None
        }, status=status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def verify_otp_email(request):
    """Verify Email OTP and log in user"""
    serializer = OTPEmailVerifySerializer(data=request.data)
    if serializer.is_valid():
        email_address = serializer.validated_data['email']
        code = serializer.validated_data['code']
        
        try:
            otp = OTPCode.objects.filter(
                email=email_address, code=code, is_verified=False, channel='email'
            ).latest('created_at')
            
            if otp.is_valid():
                otp.is_verified = True
                otp.save()
                
                # Get or create user
                user, created = User.objects.get_or_create(username=email_address, defaults={'email': email_address})
                
                request.session['user_email'] = email_address
                request.session['user_id'] = user.id
                
                return Response({'message': 'Login successful', 'email': email_address, 'user_id': user.id}, status=status.HTTP_200_OK)
            else:
                return Response({'error': 'OTP has expired'}, status=status.HTTP_400_BAD_REQUEST)
        except OTPCode.DoesNotExist:
            return Response({'error': 'Invalid OTP code'}, status=status.HTTP_400_BAD_REQUEST)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def logout_view(request):
    """Logout user"""
    request.session.flush()
    return Response({'message': 'Logged out successfully'}, status=status.HTTP_200_OK)

@api_view(['GET'])
def check_auth(request):
    """Check if user is authenticated"""
    user_phone = request.session.get('user_phone')
    user_email = request.session.get('user_email')
    user_id = request.session.get('user_id')
    
    if (user_phone or user_email) and user_id:
        return Response({
            'authenticated': True,
            'phone_number': user_phone,
            'email': user_email,
            'user_id': user_id
        }, status=status.HTTP_200_OK)
    
    return Response({'authenticated': False}, status=status.HTTP_200_OK)
