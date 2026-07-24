const Card = ({ className, ...props }) => (
  <div className={`rounded-2xl border border-white/10 bg-white/5 text-white shadow-sm ${className}`} {...props} />
);

const CardHeader = ({ className, ...props }) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className}`} {...props} />
);

const CardTitle = ({ className, ...props }) => (
  <h3 className={`text-xl font-bold tracking-tight text-white ${className}`} {...props} />
);

const CardDescription = ({ className, ...props }) => (
  <p className={`text-sm text-slate-400 ${className}`} {...props} />
);

const CardContent = ({ className, ...props }) => (
  <div className={`p-6 ${className}`} {...props} />
);

const CardFooter = ({ className, ...props }) => (
  <div className={`flex items-center p-6 pt-0 ${className}`} {...props} />
);

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
