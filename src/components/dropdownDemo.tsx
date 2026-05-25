import { useState } from "react";
import DropDownPicker from "react-native-dropdown-picker";

const DropDownComponent = ({
  open = false,
  setOpen,
}: {
  open: boolean;
  setOpen: () => void;
}) => {
  //   const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    { label: "item1", value: "item1" },
    { label: "item2", value: "item2" },
  ]);
  return (
    <>
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
      />
    </>
  );
};
export default DropDownComponent;
