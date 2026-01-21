import React, { useMemo, useState } from "react";
import { Outlet, Link, NavLink } from "react-router-dom";
import { useStateContext } from "./contexts/ContextProvider";

export default function DefaultLayout() {
  const { user, token } = useStateContext();
  const [query, setQuery] = useState("");

  const nowShowing = useMemo(
    () => [
      { title: "Dune: Part Two", tag: "IMAX • 19:30", rating: "8.6" },
      { title: "Oppenheimer", tag: "Dolby Atmos • 21:10", rating: "8.4" },
      { title: "Interstellar", tag: "Повторний показ • 18:00", rating: "8.7" },
    ],
    []
  );

  const navItems = useMemo(
    () => [
      { to: "/movies", label: "Фільми" },
      { to: "/schedule", label: "Розклад" },
      { to: "/tickets", label: "Квитки" },
      { to: "/offers", label: "Акції" },
      { to: "/about", label: "Про кінотеатр" },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-80 w-[600px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex items-center gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-amber-500 shadow-sm shadow-red-600/30">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-white"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4 6a2 2 0 0 1 2-2h2v2H6v2H4V6Zm0 6h2v2H4v-2Zm0 6h2v-2H4v2Zm6-12h4V4h-4v2Zm6 0h2a2 2 0 0 1 2 2v2h-2V6h-2V4Zm4 8h-2v2h2v-2Zm-2 6h2v-2h-2v2ZM10 20h4v-2h-4v2Z" />
              </svg>
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">
                Cine<span className="text-amber-400">Hall</span>
              </div>
              <div className="text-xs text-slate-400">Квитки онлайн</div>
            </div>
          </Link>

          <div className="relative ml-auto hidden w-full max-w-md md:block">
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10 2a8 8 0 1 1 5.293 14.293l4.707 4.707-1.414 1.414-4.707-4.707A8 8 0 0 1 10 2Zm0 2a6 6 0 1 0 0 12a6 6 0 0 0 0-12Z" />
              </svg>
            </div>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Пошук: фільм, жанр, актор…"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-10 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none ring-0 focus:border-amber-400/40 focus:bg-white/10"
            />
            {query?.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute inset-y-0 right-2 my-auto h-8 rounded-xl px-3 cursor-pointer text-xs text-slate-300 hover:bg-white/10"
              >
                Очистити
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {token != null ? (
              <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                  <div className="text-sm font-medium">
                    {user?.name || "Користувач"}
                  </div>
                  <div className="text-xs text-slate-400">
                    {user?.email || "Обліковий запис"}
                  </div>
                </div>
                <div className="h-10 w-10 rounded-2xl bg-white/10 ring-1 ring-white/10" />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
                >
                  Увійти
                </Link>
                <Link
                  to="/register"
                  className="rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-3 py-2 text-sm font-medium text-white shadow-sm shadow-red-600/20 hover:opacity-95"
                >
                  Реєстрація
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="relative flex-1">
        <div className="mx-auto grid grid-cols-12 gap-4 px-4 py-6">
          <aside className="col-span-12 lg:col-span-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Навігація
              </div>

              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      [
                        "flex items-center justify-between rounded-2xl px-3 py-2 text-sm transition",
                        isActive
                          ? "bg-gradient-to-r from-red-600/30 to-amber-500/20 ring-1 ring-amber-400/20"
                          : "hover:bg-white/10 text-slate-200",
                      ].join(" ")
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-400">›</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="text-sm font-semibold">Прем’єра тижня</div>
                <div className="mt-1 text-xs text-slate-400">
                  Бронюйте місця завчасно — найкращі ряди розбирають першими.
                </div>
                <Link
                  to="/tickets"
                  className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-red-600 to-amber-500 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-red-600/20 hover:opacity-95"
                >
                  Купити квитки
                </Link>
              </div>
            </div>
          </aside>

          <main className="col-span-12 lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-lg font-semibold">Вітаємо!</div>
                  <div className="text-sm text-slate-400">
                    Актуальні сеанси, новинки та бронювання місць у кілька кліків.
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to="/schedule"
                    className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
                  >
                    Розклад
                  </Link>
                  <Link
                    to="/movies"
                    className="rounded-2xl bg-white/10 px-3 py-2 text-sm hover:bg-white/15"
                  >
                    Каталог
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <Outlet />
              </div>
            </div>

            <div className="mt-4 block md:hidden">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Пошук
                </div>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Фільм, жанр, актор…"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-amber-400/40 focus:bg-white/10"
                />
              </div>
            </div>
          </main>

          <aside className="col-span-12 lg:col-span-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Зараз у кіно
                </div>
                <Link
                  to="/movies"
                  className="text-xs text-amber-400 hover:underline"
                >
                  Усі
                </Link>
              </div>

              <div className="flex flex-col gap-2">
                {nowShowing.map((m) => (
                  <div
                    key={m.title}
                    className="rounded-2xl border border-white/10 bg-slate-950/40 p-3 transition hover:bg-slate-950/55"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">{m.title}</div>
                        <div className="mt-1 text-xs text-slate-400">{m.tag}</div>
                      </div>
                      <div className="shrink-0 rounded-xl bg-amber-400/10 px-2 py-1 text-xs text-amber-300 ring-1 ring-amber-400/20">
                        ★ {m.rating}
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Link
                        to="/tickets"
                        className="flex-1 rounded-xl bg-white/10 px-3 py-2 text-center text-xs hover:bg-white/15"
                      >
                        Місця
                      </Link>
                      <Link
                        to="/schedule"
                        className="flex-1 rounded-xl bg-gradient-to-r from-red-600/80 to-amber-500/70 px-3 py-2 text-center text-xs font-medium text-white hover:opacity-95"
                      >
                        Сеанси
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="text-sm font-semibold">Клубна картка</div>
                <div className="mt-1 text-xs text-slate-400">
                  Накопичуйте бонуси за покупки та отримуйте знижки на попкорн.
                </div>
                <Link
                  to="/offers"
                  className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
                >
                  Дізнатися умови
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <footer className="border-t border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-slate-400">
            © {new Date().getFullYear()} CineHall. Усі права захищені.
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link to="/privacy" className="text-slate-300 hover:text-white">
              Політика конфіденційності
            </Link>
            <Link to="/terms" className="text-slate-300 hover:text-white">
              Умови користування
            </Link>
            <Link to="/contacts" className="text-slate-300 hover:text-white">
              Контакти
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
