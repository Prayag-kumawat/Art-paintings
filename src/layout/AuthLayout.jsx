const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f6f3] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-serif font-semibold text-center">
          {title}
        </h1>
        <p className="text-center text-sm text-gray-600 mt-2 mb-6">
          {subtitle}
        </p>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
