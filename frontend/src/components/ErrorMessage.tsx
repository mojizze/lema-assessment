interface ErrorMessageProps {
  message: string;
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-lg text-red-600">{message}</div>
    </div>
  );
};

export default ErrorMessage;
