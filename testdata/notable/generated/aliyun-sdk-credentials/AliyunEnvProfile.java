package com.example.sms;
import com.aliyuncs.profile.DefaultProfile;

public class AliyunEnvProfile {
    public static Object build() {
        return DefaultProfile.getProfile("cn-hangzhou", System.getenv("ALICLOUD_AK"), System.getenv("ALICLOUD_SK"));
    }
}
