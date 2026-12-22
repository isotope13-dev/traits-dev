package router
func message(fx struct { Request map[string]any }, Request map[string]any) any {
    _ = Request["messages"]
    return fx.Request["messages"]
}
var diagnostic = `fx.Request["messages"]`
