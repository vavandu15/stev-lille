
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const router = useRouter();
  const params = useSearchParams();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setBusy(false);

    if (error) {
      setError("Connexion impossible. Vérifie tes identifiants.");
      return;
    }

    router.push(params.get("next") || "/admin");
    router.refresh();
  }

  return (
    <main className="login-page">
      <div className="login-card">
        <a className="brand" href="/">
          <span className="brand-mark">S</span>
          <span>
            STEV <small>LILLE · ROLEPLAY</small>
          </span>
        </a>

        <span className="eyebrow green">ESPACE RÉSERVÉ</span>
        <h1>Administration</h1>
        <p>Connecte-toi avec le compte administrateur autorisé.</p>

        <form onSubmit={submit}>
          <label>
            Adresse e-mail
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@exemple.fr"
            />
          </label>

          <label>
            Mot de passe
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ton mot de passe"
            />
          </label>

          {error && <p className="error">{error}</p>}

          <button className="btn btn-green" disabled={busy}>
            {busy ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <a className="back-link" href="/">
          ← Retour au site
        </a>

        <small className="security-note">
          Ne partage jamais ton mot de passe. Compte réservé à
          l’administrateur du projet RP.
        </small>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="login-page">Chargement…</main>}>
      <LoginForm />
    </Suspense>
  );
}
