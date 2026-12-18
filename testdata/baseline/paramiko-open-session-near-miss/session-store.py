class SessionStore:
    def open_session(self, name):
        return {"name": name}


def resume(store, name):
    return store.open_session(name)
