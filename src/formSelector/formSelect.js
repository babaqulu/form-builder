import { create } from "zustand";

export const useFormStore = create((set) => ({
  fields: [],
  selectedFieldId:null,

  addField: (type) => {
    const base = {
      id: crypto.randomUUID(),
      type,
      label: `New ${type}`,
      required: false,
    };

    // type-a görə default-lar
    const defaultsByType = {
      text: { placeholder: "Type..." },
      number: { placeholder: "0" },
      radio: { options: ["Option 1", "Option 2"] },
      checkbox: { defaultChecked: false, options: ["Option 1", "Option 2"] },
      date: {}, // input type="date" üçün xüsusi default şərt deyil
      textarea: { placeholder: "Write...", rows: 4 },
      dropdown: { options: ["Option 1", "Option 2"] },
    };

    const newField = { ...base, ...(defaultsByType[type] || {}) };

    set((state) => ({
      fields: [...state.fields, newField],
    }));
  },

  removeField: (id) =>
    set((state) => ({
      fields: state.fields.filter((f) => f.id !== id),
    })),


  selectField:(id)=>
    set({selectedFieldId:id}),
  deselectField: ()=>
    set({selectedFieldId:null}),

  updateSelectedField:(patch)=>
    set((state)=>({
      fields: state.fields.map((field)=>field.id === state.selectedFieldId
      ? {...field, ...patch}
      :field),
    })),

    addOptionsToSelectedField:()=>
      set((state)=>({
        fields: state.fields.map((field)=>{
          if (field.id !== state.selectedFieldId) return field;

          const currentOptions = field.options || [];
          return{
            ...field,
            options:[...currentOptions, `Option ${currentOptions.length + 1}`],
          };
        })
      })),

    updateSelectedFieldOption:(index,value)=>
      set((state)=>({
        fields: state.fields.map((field)=>{
          if (field.id !== state.selectedFieldId) return field;

          const nextOptions = [...(field.options || [])];
          nextOptions[index]=value;

          return{
            ...field,
            options:nextOptions,
          };
        })
      })),
      
    removeSelectedFieldOption:(index)=>
      set((state)=>({
        fields: state.fields.map((field)=>{
          if (field.id !== state.selectedFieldId) return field;

          return{
            ...field,
            options: field.options.filter((_, i)=> i !== index),
          };
        })
      })),

    moveFieldUp: (id) =>
    set((state) => {
      const index = state.fields.findIndex((field) => field.id === id);

      if (index <= 0) return state;

      const nextFields = [...state.fields];

      [nextFields[index - 1], nextFields[index]] = [
        nextFields[index],
        nextFields[index - 1],
      ];

      return { fields: nextFields };
    }),

  moveFieldDown: (id) =>
    set((state) => {
      const index = state.fields.findIndex((field) => field.id === id);

      if (index === -1 || index >= state.fields.length - 1) return state;

      const nextFields = [...state.fields];

      [nextFields[index], nextFields[index + 1]] = [
        nextFields[index + 1],
        nextFields[index],
      ];

      return { fields: nextFields };
    }),

}));