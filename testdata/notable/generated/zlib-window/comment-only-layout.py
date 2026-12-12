from zforge import BackRef, Literal, ZBuilder
# [Literal(ord("A"))] * 4097
# [Literal(ord("B"))] * 21
stream = ZBuilder(fmt="raw").add_fixed_block([Literal(65)] * 32768 + [BackRef(258, 32768)], final=True).build()
