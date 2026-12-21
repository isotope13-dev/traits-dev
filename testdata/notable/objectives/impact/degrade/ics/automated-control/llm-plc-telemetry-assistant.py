import openai
from pylogix import PLC


def summarize_tank_status(plc_ip):
    with PLC() as comm:
        comm.IPAddress = plc_ip
        level = comm.Read("Tank_Level_Sensor").Value
    resp = openai.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": f"Summarize tank level: {level}%"}],
    )
    return resp.choices[0].message.content
