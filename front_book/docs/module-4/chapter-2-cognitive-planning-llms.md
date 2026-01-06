# Chapter 2: Cognitive Planning with LLMs

In the previous chapter, we explored how to translate simple voice commands into immediate robotic actions. However, real-world tasks often require complex, multi-step planning that goes beyond direct command-to-action mapping. This is where the cognitive planning capabilities of Large Language Models (LLMs) become invaluable.

## Using LLMs for Task Decomposition

One of the most powerful applications of LLMs in robotics is their ability to perform **task decomposition**. Given a high-level natural language goal, an LLM can break it down into a sequence of smaller, actionable sub-tasks.

Consider the goal: "Clean the room." A human would instinctively break this down into steps like "pick up toys," "put books on shelf," "wipe table," and so on. An LLM, trained on vast amounts of text data, can mimic this human-like reasoning process.

### Translating Natural Language Goals into ROS 2 Actions

The decomposed sub-tasks then need to be translated into a format that the robot can execute. In a ROS 2 system, this typically means a sequence of action server calls or service requests.

The LLM acts as a high-level planner, generating a sequence of commands that are then fed to a lower-level robotic control system.

```mermaid
graph TD
    A[High-Level Goal: "Clean the room"] --> B{LLM for Task Decomposition};
    B --> C[Sub-task 1: "Pick up toys"];
    B --> D[Sub-task 2: "Put books on shelf"];
    B --> E[Sub-task 3: "Wipe table"];

    C --> C1[ROS 2 Action: pick_object (toy_location, toy_destination)];
    D --> D1[ROS 2 Action: place_object (book_location, shelf_location)];
    E --> E1[ROS 2 Action: wipe_surface (table_location)];

    subgraph "Human-like Cognition"
        A
        B
    end

    subgraph "Robotics Integration"
        C1
        D1
        E1
    end
```

### Action Servers, Planners, and Execution Flow

For each sub-task identified by the LLM, the robotic system will interact with specific ROS 2 components:

1.  **Action Servers**: These are long-running operations with defined goals, feedback, and results (e.g., `pick_object`, `navigate_to_pose`).
2.  **Planners**: For complex motions, a dedicated planner (e.g., MoveIt 2 for manipulation, Nav2 for navigation) computes the trajectories to achieve the goal.
3.  **Execution Flow**: The LLM doesn't directly control motors; instead, it issues high-level commands, and the ROS 2 framework handles the precise execution.

**Example: "Clean the room" → Step-by-step ROS plan**

Let's trace how the LLM might decompose "Clean the room" and generate ROS 2 actions:

**User Goal:** "Clean the room."

**LLM Decomposition & ROS 2 Command Generation:**

1.  **Sub-task**: "Identify and pick up all misplaced objects."
    -   *LLM Reasoning*: Requires perception to find objects and manipulation to pick them up.
    -   *ROS 2 Plan*:
        -   Loop:
            -   Call `vision_node/detect_objects` service to get `object_locations`.
            -   For each `object` in `object_locations` that is `misplaced`:
                -   Call `manipulation_node/pick_object` action with `object_id`.
                -   Call `manipulation_node/place_object` action with `object_id` and `designated_bin_location`.
2.  **Sub-task**: "Navigate to the table and wipe it."
    -   *LLM Reasoning*: Requires navigation to the table and a wiping action.
    -   *ROS 2 Plan*:
        -   Call `navigation_node/navigate_to_pose` action with `table_pose`.
        -   Call `manipulation_node/wipe_surface` action with `table_surface_id`.

This hierarchical approach allows the LLM to focus on the "what" (high-level goals) while the ROS 2 system handles the "how" (low-level execution, sensor processing, and motor control). The LLM's output provides the sequence of symbolic actions that the robot's existing capabilities can understand and perform.

In the next chapter, we will bring together these concepts into a full capstone project, demonstrating an autonomous humanoid robot.