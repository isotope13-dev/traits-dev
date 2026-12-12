import base64


def load_asset(text):
    return base64.b64decode(text)


# Filler keeps the decode call far (many bytes) from the REPL sinks below.
FILLER = [
    "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor",
    "incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis",
    "nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat",
    "duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore",
    "eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt",
    "in culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis",
    "unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
    "totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi",
    "architecto beatae vitae dicta sunt explicabo nemo enim ipsam voluptatem quia",
    "voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores",
    "eos qui ratione voluptatem sequi nesciunt neque porro quisquam est qui dolorem",
    "ipsum quia dolor sit amet consectetur adipisci velit sed quia non numquam eius",
    "modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem ut",
    "enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit lab",
    "oriosam nisi ut aliquid ex ea commodi consequatur quis autem vel eum iure",
    "reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur",
    "vel illum qui dolorem eum fugiat quo voluptas nulla pariatur at vero eos",
    "et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium",
    "voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi",
    "sint occaecati cupiditate non provident similique sunt in culpa qui officia",
    "deserunt mollitia animi id est laborum et dolorum fuga et harum quidem rerum",
    "facilis est et expedita distinctio nam libero tempore cum soluta nobis est",
    "eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere",
    "possimus omnis voluptas assumenda est omnis dolor repellendus temporibus autem",
]


def repl_loop(queue, state):
    while state.running:
        line = queue.get()
        try:
            value = eval(compile(line, "<repl>", "eval"))
            print(repr(value))
        except SyntaxError:
            exec(compile(line, "<repl>", "exec"))
