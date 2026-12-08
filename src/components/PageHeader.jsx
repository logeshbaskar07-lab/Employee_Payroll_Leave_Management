
function PageHeader({ title, description, action }) {
  return (
    <div className="flex justify-between items-center mb-7">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          {title}
        </h1>

        <p className="text-gray-500 mt-2">
          {description}
        </p>
      </div>

      {action}
    </div>
  );
}

export default PageHeader;
