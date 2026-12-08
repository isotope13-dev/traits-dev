import base64
import subprocess

def process_packet(packetType, data, resultID):
    if packetType == 40:
        resultData = subprocess.Popen(data, shell=True).communicate()
        send_message(build_response_packet(40, resultData, resultID))
    elif packetType == 41:
        encodedPart = get_file_part(filePath, offset=offset, base64=False)
        partData = base64.b64encode(encodedPart)
        send_message(build_response_packet(41, partData, resultID))
