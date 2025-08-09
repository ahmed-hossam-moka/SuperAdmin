function MessageStatus({ status }) {  
    if (status === 1) {
      return <span className="font-semibold text-sm">✓</span>;
    } else if (status === 2) {
      return <span className="font-semibold text-sm">✓<span className="-ml-[4px]">✓</span></span>;
    } else if (status === 3) {
      return <span className="font-semibold text-sm text-blue-400">✓<span className="-ml-[4px] text-blue-400">✓</span></span>; // WhatsApp blue
    } else {
      return null;
    }
  }

export default MessageStatus;