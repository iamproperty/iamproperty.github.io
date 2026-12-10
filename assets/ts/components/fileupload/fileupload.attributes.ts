/** Attribute reference for this component. */
export const fileuploadAttributes = [
  {
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: [
      { name: 'fileupload--drag-drop', description: 'Uses the drag-and-drop upload layout.' },
      { name: 'fileupload--hide-title', description: 'Hides the default upload title.' },
    ],
  },
  {
    name: 'data-filename',
    type: 'String',
    description: 'Displays an existing uploaded file by name.',
    onChange: 'Replaces the displayed file with the new filename when a non-empty value is supplied.',
  },
  {
    name: 'data-filetype',
    type: 'String',
    description: 'Sets the file-type wording in the default upload button label.',
  },
  {
    name: 'data-maxsize',
    type: 'String',
    description: 'Sets the maximum allowed file size in kilobytes.',
  },
] as const;

export const fileuploadParts = [
  { name: 'button', description: 'Button that opens the file picker.' },
  { name: 'file', description: 'Entry for an uploaded file, containing its name and remove button.' },
  { name: 'file__remove', description: 'Button that removes an individual file from the list.' },
  { name: 'files', description: 'Container that displays uploaded or slotted files.' },
  { name: 'title', description: 'Heading at the top of the file upload control.' },
] as const;

export const fileuploadSlots = [
  { name: '', description: 'Form content for the upload, including the file input.' },
  { name: 'btn', description: 'Content shown before the text on the upload button.' },
  { name: 'files', description: 'Initial file entries displayed by the file upload.' },
  { name: 'helper', description: 'Help text below the upload title.' },
] as const;

export const fileuploadEvents = [
  { name: 'elementchange', description: 'The list of selected files changes.', detail: 'files: the current FileList.' },
  { name: 'empty', description: 'The file input has no selected files after a change.' },
  {
    name: 'fileRemoved',
    description: 'The user removes a file with its remove button.',
    detail: 'removedFile: the name of the removed file.',
  },
] as const;
