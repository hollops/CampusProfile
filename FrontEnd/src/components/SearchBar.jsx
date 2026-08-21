import Button from './Button';
function SearchBar() {

  return (
    <div className="search-bar">
      <input type="text" placeholder="Search..." className="text-1" />
      <Button className="btn-1">Search</Button>
     
    </div>
  );
}

export default SearchBar;
