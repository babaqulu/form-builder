
import TextIcon from "../assets/text.svg?react"
import Num from "../assets/number.svg?react"
import CheckBox from "../assets/checkbox.svg?react"
import DatePicker from "../assets/date.svg?react"
import TextArea from "../assets/textArea.svg?react"
import DropDown from "../assets/dropDown.svg?react"
import Radio from "../assets/radio.svg?react"

export const forms = [
  {
    id: 1,
    type: "text",
    tittle: "Text Input",
    subtittle: "Add text input",
    image: TextIcon,
  },
  {
    id: 2,
    type: "number",
    tittle: "Number",
    subtittle: "Add number",
    image: Num,

  },
  {
    id: 3,
    type: "checkbox",
    tittle: "Checkbox",
    subtittle: "Add checkbox",
    image: CheckBox,

  },
  {
    id: 4,
    type: "date",
    tittle: "Date Picker",
    subtittle: "Add date picker",
    image:  DatePicker,

  },
  {
    id: 5,
    type: "textarea",
    tittle: "Text Area",
    subtittle: "Add text area",
    image: TextArea,

  },
  {
    id: 6,
    type: "dropdown",
    tittle: "Dropdown",
    subtittle: "Add dropdown",
    image: DropDown,

  },
  {
    id: 7,
    type: "radio",
    tittle: "Radio Group",
    subtittle: "Add radio group",
    image: Radio,

  }
]
