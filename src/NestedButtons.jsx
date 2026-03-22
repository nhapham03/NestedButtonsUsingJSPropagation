function NestedButtons() {
  const handleOuterClick = () => {
    alert("Outer container clicked!");
  };

  const handleInnerClick = (e) => {
    e.stopPropagation();
    alert("Inner button clicked!");
  };

  return (
    <div
      onClick={handleOuterClick}
      style={{ padding: "40px", border: "2px solid black", width: "300px" }}
    >
      <p>Outer Container</p>
      <button onClick={handleInnerClick}>Inner Button</button>
    </div>
  );
}

export default NestedButtons;
