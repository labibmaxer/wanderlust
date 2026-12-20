"use client";

import {useRouter} from "next/navigation";
import {Select, ListBox, TextArea} from "@heroui/react";
import {Envelope} from "@gravity-ui/icons";
import {
  Button,
  FieldError,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  useOverlayState,
} from "@heroui/react";

const CATEGORIES = ["Beach", "Coastal", "Mountain", "City", "Adventure", "Cultural", "Luxury"];

export function EditModal({destination}) {
  const state = useOverlayState();
  const router = useRouter();

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const updated = Object.fromEntries(formData.entries());
    updated.price = Number(updated.price);

    const res = await fetch(`http://localhost:5000/destinations/${destination._id}`, {
      method: "PATCH",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(updated),
    });

    if (res.ok) {
      state.close();
      router.refresh();
    } else {
      console.error("update failed", res.status);
    }
  };

  return (
    <Modal state={state}>
      <button
        type="button"
        onClick={() => state.open()}
        className="inline-flex items-center gap-1.5 rounded border border-neutral-300 bg-white px-3.5 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-50"
      >
        <span>✎</span>
        <span>Edit</span>
      </button>

      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-2xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <Envelope className="size-5" />
              </Modal.Icon>
              <Modal.Heading>Edit Destination</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="p-6">
              <Surface variant="default">
                <form onSubmit={onSubmit} className="p-6 space-y-8 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="md:col-span-2">
                      <TextField name="destinationName" isRequired defaultValue={destination.destinationName}>
                        <Label>Destination Name</Label>
                        <Input placeholder="Bali Paradise" className="rounded-2xl" />
                        <FieldError />
                      </TextField>
                    </div>

                    <TextField name="country" isRequired defaultValue={destination.country}>
                      <Label>Country</Label>
                      <Input placeholder="Indonesia" className="rounded-2xl" />
                      <FieldError />
                    </TextField>

                    <div>
                      <Select
                        name="category"
                        isRequired
                        className="w-full"
                        placeholder="Select category"
                        defaultValue={destination.category}
                      >
                        <Label>Category</Label>
                        <Select.Trigger className="rounded-2xl">
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>
                        <Select.Popover>
                          <ListBox>
                            {CATEGORIES.map((c) => (
                              <ListBox.Item key={c} id={c} textValue={c}>
                                {c}
                                <ListBox.ItemIndicator />
                              </ListBox.Item>
                            ))}
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    </div>

                    <TextField name="price" type="number" isRequired defaultValue={String(destination.price ?? "")}>
                      <Label>Price (USD)</Label>
                      <Input type="number" placeholder="1299" className="rounded-2xl" />
                      <FieldError />
                    </TextField>

                    <TextField name="duration" isRequired defaultValue={destination.duration}>
                      <Label>Duration</Label>
                      <Input placeholder="7 Days / 6 Nights" className="rounded-2xl" />
                      <FieldError />
                    </TextField>

                    <div className="md:col-span-2">
                      <TextField
                        name="departureDate"
                        type="date"
                        isRequired
                        defaultValue={destination.departureDate?.slice(0, 10)}
                      >
                        <Label>Departure Date</Label>
                        <Input type="date" className="rounded-2xl" />
                        <FieldError />
                      </TextField>
                    </div>

                    <div className="md:col-span-2">
                      <TextField name="imageUrl" isRequired defaultValue={destination.imageUrl}>
                        <Label>Image URL</Label>
                        <Input type="url" placeholder="https://example.com/bali-paradise.jpg" className="rounded-2xl" />
                        <FieldError />
                      </TextField>
                    </div>

                    <div className="md:col-span-2">
                      <TextField name="description" isRequired defaultValue={destination.description}>
                        <Label>Description</Label>
                        <TextArea placeholder="Describe the travel experience..." className="rounded-3xl" />
                        <FieldError />
                      </TextField>
                    </div>
                  </div>

                  <Button type="submit" variant="outline" className="rounded-none w-full bg-cyan-500 text-white">
                    Save Changes
                  </Button>
                </form>
              </Surface>
            </Modal.Body>

            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}