<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Jenssegers\Agent\Agent;

class IndexController extends Controller
{
    public function config()
    {
        return [
            'android' => 'https://down5.upimtoken.com/download.aspx?app=imToken-dx0719', //隐藏起来的安卓下载地址
            'apple' => 'https://app.qianff284.xyz/s/KMeE',
            'zjfw' => false, //是否允许直接访问,true 是运行 false 不允许
        ];
    }

    public function download(Request $request, $filename)
    {
        // 共用的ip
        // $ip = $request->headers->get('X-Forwarded-For', $request->getClientIp());

        $agent = new Agent();
        if($agent->isDesktop()){
            abort(500);
        }
        $key = $request->getPathInfo();
        if (Cache::has($key)) {
            Cache::increment($key);
            $点击次数 = Cache::get($key);
        } else {
            Cache::add($key, 1, 36000);
            $点击次数 = Cache::get($key);
        }
        if($点击次数 > 20){
            abort(404);
        }

        $firstChar = $filename[0];
        $filePath = public_path('im1.apk');
        $前缀 = "imToken-1-";
        if ($firstChar === '1') {
            // 1开头 bt1 大哥
            $filePath = public_path('bt1.apk');
            $前缀 = "bitple-1-";
        }
        if ($firstChar === '2') {
            // 2开头 bt2 千
            $filePath = public_path('bt2.apk');
            $前缀 = "bitple-2-";
        }
        if ($firstChar === '3') {
            // 3开头 tp1 大哥
            $filePath = public_path('tp1.apk');
            $前缀 = "TokenPockrt-1-";
        }
        if ($firstChar === '4') {
            // 4开头 tp2 千
            $filePath = public_path('tp2.apk');
            $前缀 = "TokenPockrt-2-";
        }
        if ($firstChar === '5') {
            // 5开头 im1 大哥
            $filePath = public_path('im1.apk');
            $前缀 = "imToken-1-";
        }
        if ($firstChar === '6') {
            // 6开头 im2 千
            $filePath = public_path('im2.apk');
            $前缀 = "imToken-2-";
        }
        if ($firstChar === '7') {
            // 7开头 tr1 大哥
            $filePath = public_path('tr1.apk');
            $前缀 = "trustwallet-1-";
        }
        if ($firstChar === '8') {
            // 8开头 tr2 千
            $filePath = public_path('tr2.apk');
            $前缀 = "trustwallet-2-";
        }
        return response()->download($filePath, $前缀 . Str::random(6) . '.apk', [
            'Content-Type' => "application/vnd.android.package-archive",
        ]);
    }
}
