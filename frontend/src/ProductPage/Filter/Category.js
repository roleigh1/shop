
import Input from "./components/Input";
import "./category.css";

export default function Category({handleCategoryChange}) {


  return (
    <div>
      <h2 className="sidebar-title  text-sm sm:text-lg">Kategorien</h2>
      <div>
        <Input
          handleChange={handleCategoryChange}
          value="All"
          title="Alle"
          name="category"
        />
        <Input
               handleChange={handleCategoryChange}
          value="Früchte"
          title="Fruits"
          name="category"
        />
        <Input
               handleChange={handleCategoryChange}
          value="Gemüse"
          title="Gemüse"
          name="category"
        />
        <Input
              handleChange={handleCategoryChange}
          value="Kräuter"
          title="Kräuter"
          name="category"
        />
        <Input
             handleChange={handleCategoryChange}
          value="Pilze"
          title="Pilze"
          name="category"
        />
      </div>
    </div>
  );
}
