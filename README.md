# HR Workflow Designer Prototype

A React-based visual workflow builder designed for HR admins to visually create, configure, and test internal processes such as onboarding and leave approvals. This prototype demonstrates a modular front-end architecture using **React Flow**, **TypeScript**, and **Vite**.

## 🏗 Architecture

The project follows a clean, domain-driven folder structure to separate canvas logic, node configuration, and API interaction.

### **Tech Stack**
* **Core:** React (Vite), TypeScript
* **Canvas Engine:** React Flow (Custom nodes, positioning, edge management)
* **State Management:** Zustand (Global store for nodes/edges/selection)
* **Forms:** React Hook Form (Complex configuration forms with validation)
* **Styling:** Tailwind CSS + Lucide React Icons

### **Folder Structure**
```text
src/
├── api/             # Mock API Layer (Simulates backend latency & logic)
├── components/
│   ├── panels/      # Sidebar, Settings Panel, Sandbox Modal
│   └── ui/          # Reusable UI elements
├── nodes/           # Custom React Flow Node definitions (Start, Task, Approval, etc.)
├── store/           # Zustand Store (Manages graph state & selection logic)
├── types/           # Shared TypeScript interfaces (Strict typing for nodes/API)
└── App.tsx          # Main Application Layout & Canvas Composition
```

---

## 🚀 How to Run

**Prerequisites:** Node.js (v16 or higher).

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    ```bash
    npm run dev
    ```

3.  **Open Application:**
    Navigate to `http://localhost:5173` in your browser.

---

## 💡 Design Decisions

### **1. State Management (Zustand)**
I chose **Zustand** over React Context or Redux for managing the workflow state. React Flow applications involve frequent state updates (dragging nodes, connecting edges). Zustand provides transient updates and better performance optimization without the boilerplate of Redux, ensuring the canvas remains smooth.

### **2. Dynamic Configuration Forms**
The "Node Form Panel" uses **React Hook Form**.
* **Why:** The requirement specified complex forms with dynamic fields (e.g., changing parameters based on the selected "Automated Action").
* **Implementation:** The form listens to the global selection state. When a user selects a node, the form strictly resets to that node's data. I implemented specific logic to prevent "infinite render loops" caused by bi-directional data binding between the global store and the local form state.

### **3. Simulation Strategy (BFS)**
To fulfill the "Workflow Testing/Sandbox" requirement, I implemented a **Breadth-First Search (BFS)** traversal algorithm within the Mock API layer.
* **Logic:** The simulator identifies the "Start Node" and traverses connected edges.
* **Validation:** It checks for structural validity (e.g., "Start Node must be first") and logs every step (Task assignment, Auto-approval logic) to a visual console.

### **4. Custom Node Components**
Instead of default nodes, I built a `CustomNode` component to display critical metadata directly on the canvas, such as the **Assignee** for tasks or the **Role** for approvals. This improves the "at-a-glance" readability of the workflow.

---

## ✅ Completed vs. Future Work

### **Completed Features**
* **Workflow Canvas:** Drag-and-drop and Click-to-Add interface using React Flow.
* **Custom Node Types:** Implemented all 5 required types: Start, Task, Approval, Automated Step, and End Node.
* **Node Configuration:** Fully functional settings panel with validation for required fields (e.g., Auto-approve threshold, Automated Action params).
* **Mock API Integration:** Simulates `GET /automations` and `POST /simulate` with asynchronous delays.
* **Sandbox Panel:** A modal that serializes the graph, sends it to the mock API, and displays a step-by-step execution log.

### **Future Work (With More Time)**
* **Persistent Storage:** Save and load workflows using LocalStorage or a backend endpoint (Export to JSON).
* **Advanced Validation:** Implement cycle detection (preventing infinite loops in the graph) and unconnected node warnings.
* **Undo/Redo History:** Integrate `zundo` middleware to track graph history.
* **Auto-Layout:** Integrate a layout engine (like Dagre or Elk) to automatically organize nodes hierarchically.
