import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-full flex items-center justify-center p-6 bg-default">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-main">Acesso ao sistema</h1>
          <p className="text-secondary mt-2">
            Faça login para gerenciar as rotas de entrega.
          </p>
        </div>
        <LoginForm />
        <p className="text-secondary text-xs text-center mt-6">
          Usuário padrão (dev): admin@routes.local / admin123
        </p>
      </div>
    </div>
  );
}
