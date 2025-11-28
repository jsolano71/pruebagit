const authService = {
  login(email: string, password: string) {
    if (email === "test@correo.com" && password === "1234") {
      return true;
    }
    return false;
  }
};

export default authService;
