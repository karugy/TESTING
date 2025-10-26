import { AddItemDialog } from '../AddItemDialog';

export default function AddItemDialogExample() {
  return (
    <div className="p-4">
      <AddItemDialog
        onAddItem={(item) => console.log('Added item:', item)}
      />
    </div>
  );
}