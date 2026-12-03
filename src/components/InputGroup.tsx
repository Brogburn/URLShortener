interface Props {
  color: "primary" | "secondary";
  onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  title: string;
  value: string;
}

const InputGroup = ({ color, onSubmit, handleChange, title, value }: Props) => {
  return (
    <form className="input-group mb-3" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder={title}
        aria-label="URL to be shortened"
        aria-describedby="button-addon2"
        onChange={handleChange}
        value={value}
      />
      <button className={"btn btn-" + color} type="submit" id="button-addon2">
        Enter
      </button>
    </form>
  );
};

export default InputGroup;
