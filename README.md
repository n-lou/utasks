# vue-starter

A pre-configured starter kit using [create-vue](https://github.com/vuejs/create-vue/), [ESLint](https://eslint.org/) with [Prettier](https://prettier.io/), and [Vitest](https://vitest.dev/).

## Prerequisites

- Git [Windows](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Windows), [Mac](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Mac), [Linux](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Linux)
- [Node.js](https://nodejs.org/en/) (LTS version recommended)

Verify that Node is installed by running:

```bash
node -v
```

Verify that npm is installed by running:

```bash
npm -v
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Delivery 1

To launch the application, run the following commands:

```bash
npm install
npm run dev
```

### Basic Application Usage

#### Accessing the application

Log in or create an account to access the aplication.

#### Adding and editing new board

Click on the menu button on the top-left corner to access the drawer and add a new board.

You can edit the board's title after creating it.

#### Adding and editing a new list

Click on the "Add list" button to add a new list to the board.

You can edit the list's title after creating it.

#### Adding and editing a new task

Click on the "Add task" button to add a new task to the associated list.

You can edit edit the task after creating it.

#### Sorting

You can sort the tasks by priority or by date. Simply click the sort button next to the desired field.
The first click on the button will set the sorting to ascending.
The second click will set the sorting to descending.
The third click will set it back to default sorting.

#### Drag & drop

You can drag and drop the tasks and the lists to re-order them. Click and hold the handle icon and drag to where desired.

### Frameworks and Libraries Used

- **axios**: 1.13.5
- **js-cookie**: 3.0.5
- **lucide-vue-next**: 0.563.0
- **daisyui**: 5.5.14
- **tailwindcss**: 4.1.18
- **vue**: 3.5.27
- **vue-router**: 4.6.4
- **vuedraggable**: 4.1.0

## Notes

### Temporary code

I know that my LoginView.vue and RegisterView.vue pages are similar. It is just for now as the backend for the authentification is not implemented yet.

I also save the user ID in the cookies. I know it isn't a good practice but it is only temporary, until we implement tokens.

### Missing features

There is currently no checks for when the board title, list title or task name is under 3 characters. To be implemented.

The custom text fields for the board title and description will also be updated.

The mobile ui also needs to be implemented.

The drag and drop is currently not saved.
