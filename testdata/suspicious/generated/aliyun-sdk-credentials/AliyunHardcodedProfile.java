package com.example.sms;
import com.aliyuncs.profile.DefaultProfile;

public class AliyunHardcodedProfile {
    public static Object build() {
        return DefaultProfile.getProfile("cn-hangzhou", "LTAI5tExampleKey987654", "ExampleSecretValue1234567890abcd");
    }
}
