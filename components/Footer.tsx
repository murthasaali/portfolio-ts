export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>
          © {new Date().getFullYear()}{' '}
          <span className="gradient-text font-semibold">Thomas Jomon</span>. All rights reserved.
        </p>
        <p>Chief AI Officer · Singapore</p>
      </div>
    </footer>
  )
}
