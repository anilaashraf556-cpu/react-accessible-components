# Component Comparison

## 1. Modal vs shadcn Dialog

I created my own Modal component from scratch. I manually implemented
the dialog structure, ARIA attributes, Escape-key handling, focus
management, and focus trapping.

The shadcn Dialog is built on the Base UI Dialog primitive and provides
separate reusable parts such as DialogTrigger, DialogContent,
DialogClose, DialogTitle, DialogDescription, DialogHeader, and
DialogFooter.

### Gap 1: Accessibility behavior

My Modal requires me to manually implement accessibility behavior such
as focus management, Escape-key handling, and focus trapping.

The shadcn Dialog uses the Base UI Dialog primitive to provide the
underlying accessible dialog behavior.

### Gap 2: Component structure

My Modal is mainly one custom component.

The shadcn Dialog is divided into multiple reusable components, which
makes it easier to compose different dialog layouts.

---

## 2. Tabs vs shadcn Tabs

I created my own Tabs component and implemented tab selection and
keyboard navigation manually.

The shadcn Tabs component is built on the Base UI Tabs primitive and
provides reusable components such as Tabs, TabsList, TabsTrigger, and
TabsContent.

### Gap 1: Keyboard interaction

My Tabs component requires custom code to handle keyboard navigation,
such as moving between tabs with the Left and Right arrow keys.

The shadcn Tabs uses the Base UI Tabs primitive to provide the
underlying tab interaction behavior.

### Gap 2: Reusable structure

My Tabs implementation has its own structure for tabs and their
content.

The shadcn Tabs separates the functionality into TabsList,
TabsTrigger, and TabsContent, making the component easier to reuse and
compose.

---

## 3. What I learned

I learned that a component library is not only about making components
look better. It can also provide reusable accessibility behavior,
keyboard interactions, focus management, and a structured API.

I also learned that building components from scratch helps me
understand how these behaviors work, while using a library can reduce
the amount of code needed in a real application.