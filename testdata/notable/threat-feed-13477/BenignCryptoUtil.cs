using System;
using System.Diagnostics;
using System.IO;
using System.Security.Cryptography;

namespace CorpBackupTool
{
    public class BackupArchiver
    {
        public static void EncryptSingleBackup(string inputPath, string outputPath)
        {
            byte[] aesKey = new byte[32];
            byte[] nonce = new byte[12];
            using (var rng = RandomNumberGenerator.Create())
            {
                rng.GetBytes(aesKey);
                rng.GetBytes(nonce);
            }
            using (var rsa = new RSACryptoServiceProvider(2048))
            {
                byte[] wrapped = rsa.Encrypt(aesKey, true);
                byte[] plain = File.ReadAllBytes(inputPath);
                byte[] cipher = new byte[plain.Length];
                byte[] tag = new byte[16];
                using (var aes = new AesGcm(aesKey))
                {
                    aes.Encrypt(nonce, plain, cipher, tag);
                }
                File.WriteAllBytes(outputPath, cipher);
            }
        }

        public static void StopSingleLocalDbForBackup()
        {
            Process.Start("net.exe", "stop MSSQLSERVER");
        }
    }
}
