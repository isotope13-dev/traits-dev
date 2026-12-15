@echo off
rem Start the local Minecraft server with the bundled jar
set "SERVER_JAR=%~dp0server.jar"
if not exist "%SERVER_JAR%" (
  echo Download server.jar from the vendor site first.
  exit /b 1
)
java -Xms1G -Xmx4G -jar "%SERVER_JAR%" nogui
pause
