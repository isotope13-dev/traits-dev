gadget = %{__struct__: Ecto.Query.DynamicExpr,
  binding: %{__struct__: DBConnection.Stream,
    conn: nil, query: :invalid_query, params: [],
    opts: [log: {:erlang, :display, []}]},
  file: "cursor.ex", line: 1, fun: nil}
values = [%{__struct__: Ash.CiString, string: {gadget}}, 1]
cursor = values |> :erlang.term_to_binary() |> Base.encode64()
IO.puts(cursor)
