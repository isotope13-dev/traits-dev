import click


@click.command("print-system-prompt", help="Print the system prompt for a project.")
@click.argument("project")
def show(project):
    click.echo(build_prompt(project))
