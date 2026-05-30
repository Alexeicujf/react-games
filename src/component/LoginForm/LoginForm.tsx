import React, { useState } from "react";

interface AuthForm {
  login?: string;
  password?: string;
  code?: string;
}

interface LoginFormProps {
  onLogin: (username: string) => void;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  // Основной режим: 'login' (вход) или 'register' (регистрация)
  const [authType, setAuthType] = useState<"login" | "register">("login");

  // Дополнительный режим для показа сгенерированного кода
  const [internalMode, setInternalMode] = useState<"auth" | "show-code">(
    "auth",
  );
  const [serverCode, setServerCode] = useState<string>("");

  const [form, setForm] = useState<AuthForm>({
    login: "",
    password: "",
    code: "",
  });
  const [isFormLoading, setIsFormLoading] = useState<boolean>(false);
  const [is2FA, setIs2FA] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // 1. ЕСЛИ ВЫБРАНА РЕГИСТРАЦИЯ
    if (authType === "register" && internalMode === "auth") {
      setIsFormLoading(true);
      try {
        const response = await fetch("http://localhost:3001/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            login: form.login,
            password: form.password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setIsFormLoading(false);
          setError(data.error || "Ошибка регистрации");
          return;
        }

        setServerCode(data.code);
        setInternalMode("show-code");
        setIsFormLoading(false);
        return;
      } catch (err) {
        setIsFormLoading(false);
        setError("Нет соединения с сервером");
        return;
      }
    }

    // 2. ЕСЛИ ВЫБРАН ВХОД (Для админа без кода или юзера с кодом)
    setIsFormLoading(true);

    try {
      const response = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login: form.login,
          password: form.password,
          code: form.code,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        await delay(500);
        setIsFormLoading(false);
        setError(data.error || "Ошибка доступа");
        return;
      }

      // Если бэкенд просит код (для обычных юзеров при входе)
      if (data.status === "NEED_2FA") {
        setIsFormLoading(false);
        setIs2FA(true);
        return;
      }

      // Если вход успешен (для админа сработает сразу)
      if (data.success) {
        await delay(1000);
        setIsFormLoading(false);
        onLogin(data.user);
      }
    } catch (err) {
      await delay(500);
      setIsFormLoading(false);
      setError("Нет соединения с сервером");
    }
  };

  // ЭКРАН ПОКАЗА КОДА ПОСЛЕ РЕГИСТРАЦИИ
  if (internalMode === "show-code") {
    return (
      <div className="cyber-form">
        <h2>REGISTRATION SUCCESS</h2>
        <p
          style={{
            color: "#8a92a6",
            textAlign: "center",
            fontSize: "14px",
            margin: "10px 0",
          }}
        >
          Ваш персональный код безопасности генератора:
        </p>

        <div className="generated-code-display">{serverCode}</div>

        <p
          style={{
            color: "#ff0055",
            fontWeight: "bold",
            textAlign: "center",
            fontSize: "12px",
          }}
        >
          Запомните его. Он потребуется для входа!
        </p>
        <button
          type="button"
          className="cyber-button"
          onClick={() => {
            setInternalMode("auth");
            setAuthType("login"); // Переключаем на вход
            setIs2FA(true); // И сразу открываем поле для ввода кода
          }}
        >
          ПЕРЕЙТИ К АВТОРИЗАЦИИ
        </button>
      </div>
    );
  }

  return (
    <form className="cyber-form" onSubmit={handleSubmit}>
      {/* Динамический заголовок */}
      <h2>
        {is2FA
          ? "SECURITY VERIFICATION"
          : authType === "login"
            ? "SYSTEM ACCESS"
            : "CREATE NETRUNNER ID"}
      </h2>

      {error && <div className="error-message">{error}</div>}

      {!is2FA ? (
        <>
          <input
            type="text"
            className="cyber-input"
            value={form.login || ""}
            onChange={(e) => setForm({ ...form, login: e.target.value })}
            placeholder="ENTER LOGIN..."
            required
          />
          <input
            type="password"
            className="cyber-input"
            value={form.password || ""}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="ENTER PASSWORD..."
            required
          />
        </>
      ) : (
        <input
          type="text"
          className="cyber-input"
          value={form.code || ""}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
          placeholder="ENTER 6-DIGIT CODE..."
          maxLength={6}
          required
        />
      )}

      {/* Текст кнопки меняется в зависимости от выбранного режима */}
      <button type="submit" className="cyber-button" disabled={isFormLoading}>
        {isFormLoading
          ? "LOADING APPLICATION..."
          : is2FA
            ? "VERIFY & ENTER"
            : authType === "login"
              ? "AUTHORIZE"
              : "REGISTER ID & GET CODE"}
      </button>

      {/* Кнопка переключения режимов Вход / Регистрация */}
      {!is2FA && (
        <span
          className="switch-auth-link"
          onClick={() => {
            setError("");
            setAuthType(authType === "login" ? "register" : "login");
          }}
        >
          {authType === "login"
            ? "У меня нет аккаунта. Создать ID"
            : "Уже есть профиль? Войти"}
        </span>
      )}
    </form>
  );
};
