"use client";

import { TrashBin } from "@gravity-ui/icons";
import {AlertDialog, Button} from "@heroui/react";
import { redirect } from "next/dist/server/api-utils";

export function DeleteAlert({ destinationId }) {
    const handleDelete = async () => {
        const response = await fetch(`http://localhost:5000/destinations/${destinationId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        }); 
        const data = await response.json();
        redirect("/destinations");
        console.log(data);
    };
  return (
    <AlertDialog>
      <Button className={'text-red-400'} variant="outline"><TrashBin></TrashBin> Delete </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete Destination permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>My Awesome Destination</strong> and all of its
                data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button slot="close" variant="danger">
                Delete Destination
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}