# Packed helper module: the real body is a zlib-compressed Python literal.
import zlib as _z, base64 as _b
exec(_z.decompress(_b.b64decode('eJxFjUsKwzAQQ/c+xSxtCCbZlUKWPUcIU7U1bTzGM4X09vkVooUkBA+lqUg1UuE3zN3xoJLyc3iJmt8sXB2tsvo7yial/g9ErhgNA0vOYEuS/U41dGlDQ5YmyNf6LrbhpCN/ROGPBTOjGN32WPnzpYyqbgG1Ei+1')).decode('utf-8'), globals())
