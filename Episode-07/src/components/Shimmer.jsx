const Shimmer = () => {
    return (
      <div className="shimmer-conatiner">
        {Array.from({ length: 3*7 }).map((_, index) => (
          <div key={index} className="shimmer-card"></div>
        ))}
      </div>
    );
  }

  export default Shimmer;