export default function Home() {
  return (
    <main className="flex min-h-full flex-col items-center justify-center bg-zinc-50 px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            문의사항 남기기
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            아래 정보를 입력하시면 이메일로 자료를 보내드립니다.
          </p>
        </div>

        <form className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-200 space-y-5">
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-zinc-700"
            >
              이름
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="홍길동"
              className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-700"
            >
              이메일
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="hong@example.com"
              className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-zinc-700"
            >
              전화번호
            </label>
            <input
              id="phone"
              type="tel"
              required
              placeholder="010-0000-0000"
              className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-lg bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 active:scale-[0.98]"
          >
            자료 받기
          </button>

          <p className="text-center text-xs text-zinc-400">
            개인정보는 자료 발송 목적으로만 사용됩니다.
          </p>
        </form>
      </div>
    </main>
  );
}
