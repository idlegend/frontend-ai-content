const ResultCard = ({ result }: { result: string }) => {
    return (
      <div className="mt-4 p-4 border rounded bg-gray-50">
        <pre>{result}</pre>
      </div>
    );
  };
  
  export default ResultCard;
  