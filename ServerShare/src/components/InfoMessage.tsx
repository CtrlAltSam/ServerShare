interface InfoMessageProps {
  message: string | null;
}

function InfoMessage({ message }: InfoMessageProps) {
  if (!message) {
    return null;
  }
  return <p className="info-message">{message}</p>;
}

export default InfoMessage;
