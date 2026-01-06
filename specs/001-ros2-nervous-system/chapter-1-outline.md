# Module 1, Chapter 1: ROS 2 Fundamentals - Revised Outline

## 1. Understanding the ROS 2 Architecture

### 1.1 What is ROS 2?
-   Evolution from ROS 1 and its necessity
-   Key advantages: Distributed nature, Quality of Service (QoS), security, real-time capabilities
-   Why ROS 2 is the nervous system for humanoid robots

### 1.2 The ROS 2 Graph: A High-Level Overview
-   Visualizing the interconnected components (nodes)
-   How information flows between these components
-   Analogy: A robot as a collection of specialized "organs" communicating

## 2. Nodes: The Brain Cells of the Robot

### 2.1 Definition and Purpose
-   Independent executable processes within the ROS 2 graph
-   Each node performs a specific, isolated task (e.g., controlling a leg, processing camera data, planning movement)
-   Encapsulating robot functionality into manageable units

### 2.2 Role in a Humanoid Robot
-   Examples: A 'left_leg_controller' node, a 'head_camera_processor' node, a 'balance_controller' node.

## 3. Topics: Constant Information Flow (Sensory Input & Basic Commands)

### 3.1 Publisher-Subscriber Communication Model
-   Asynchronous, one-way communication for streaming data
-   Nodes "publish" data to a topic, other nodes "subscribe" to receive it
-   Message types: Standardized data structures (e.g., sensor_msgs/JointState, geometry_msgs/Twist)

### 3.2 Humanoid Example: Joint State Feedback
-   **Scenario**: A 'joint_encoder_node' publishes the current angles of all robot joints to a `/joint_states` topic.
-   **Subscriber**: A 'balance_controller_node' subscribes to `/joint_states` to know the robot's current pose.
-   **(Diagram description**: `joint_encoder_node` publishes `JointState` messages on `/joint_states`, `balance_controller_node` subscribes.)

## 4. Services: Specific Requests and Responses (Perceptual Queries & Action Triggers)

### 4.1 Client-Service Communication Model
-   Synchronous, two-way communication for specific request-response interactions
-   A "client" node sends a request, and a "service" node processes it and returns a response
-   Use cases: Triggering an action, querying a sensor, changing a configuration

### 4.2 Humanoid Example: Actuator Status Query
-   **Scenario**: A 'humanoid_status_monitor' node needs to check the health of a specific joint actuator.
-   **Service**: A 'actuator_diagnostics_service' offers a service `/check_actuator_health` that takes a joint ID and returns its status.
-   **Client**: The 'humanoid_status_monitor' node calls `/check_actuator_health` for `joint_id=5`.
-   **(Diagram description**: `humanoid_status_monitor` (client) sends `CheckActuatorHealth.Request` to `/check_actuator_health` (service), `actuator_diagnostics_service` (server) responds with `CheckActuatorHealth.Response`.)

## 5. Actions: Goal-Oriented, Long-Running Tasks (Complex Behaviors)

### 5.1 Client-Action Server Communication Model
-   Asynchronous, long-running, goal-oriented tasks with feedback and a final result
-   A "client" node sends a goal, an "action server" processes it, providing continuous "feedback" and a "result" when done.
-   Allows for preemption (cancelling a goal) and monitoring progress

### 5.2 Humanoid Example: Walking to a Location
-   **Scenario**: A 'mission_planner_node' wants the humanoid robot to walk to a specific coordinate.
-   **Action Server**: A 'walk_action_server' provides an action `/walk_to_goal` that takes a target `Pose`.
-   **Client**: The 'mission_planner_node' sends a `WalkToGoal.Goal` message with the target pose.
-   **Feedback**: As the robot walks, the 'walk_action_server' sends `WalkToGoal.Feedback` messages (e.g., current distance to goal, remaining steps).
-   **Result**: Upon reaching the goal, the 'walk_action_server' sends a `WalkToGoal.Result` (e.g., `success` or `failure`).
-   **(Diagram description**: `mission_planner_node` (client) sends `WalkToGoal.Goal` to `/walk_to_goal` (action), `walk_action_server` (server) sends `WalkToGoal.Feedback` messages, then `WalkToGoal.Result`.)

## 6. Launch Files: The Robot's Startup Script

### 6.1 Purpose and Functionality
-   Defining the robot's initial configuration and startup behavior
-   Simultaneously launching multiple nodes, setting parameters, and remapping topics
-   Ensuring a consistent and reproducible robot system startup

### 6.2 Structure and Usage (Conceptual)
-   Overview of elements: `node`, `executable`, `package`, `parameters`, `remappings`
-   Conceptual example: A `humanoid_startup.launch.xml` or `.py` file launching all necessary nodes for the robot's basic operation.

## 7. Quality of Service (QoS) for Reliable Humanoid Control

### 7.1 The Need for QoS in Robotics
-   Ensuring timely and reliable communication for critical tasks (e.g., balance control, emergency stops)
-   Balancing performance needs with resource constraints

### 7.2 Key QoS Settings
-   **Reliability**: Guaranteed message delivery vs. best effort (e.g., `sensor_data` can be best effort, `emergency_stop` must be reliable)
-   **Durability**: History of messages for late joiners (e.g., a map being persistent)
-   **Latency Budget**: Maximum allowed time for message delivery

## 8. Real-World Humanoid Robot Workflow: From Power-On to Task Execution

### 8.1 Scenario: "Go to the kitchen and grab a cup."
-   **Power-On**: `humanoid_startup.launch` starts all necessary nodes (controllers, sensors, navigation).
-   **Perception**: 'head_camera_processor' node publishes `/camera/image` (Topic), 'joint_encoder_node' publishes `/joint_states` (Topic).
-   **Navigation**: 'mission_planner_node' sends a `WalkToGoal.Goal` (Action) to reach the kitchen.
-   **Feedback**: 'walk_action_server' provides continuous feedback on progress (Action Feedback).
-   **Manipulation**: Upon reaching the kitchen, 'object_detector_node' finds a cup (Topic), 'manipulation_planner_node' requests a service to execute a grasp (`/execute_grasp` Service).
-   **Safety**: 'emergency_stop_node' monitors `/emergency_button` (Topic) for any critical situations.

## 9. Summary & Next Steps

### 9.1 Chapter Recap
-   Fundamentals of ROS 2 architecture and communication patterns.
-   How Nodes, Topics, Services, and Actions form the backbone of robot intelligence.
-   The role of Launch Files and QoS in building robust robotic systems.

### 9.2 Looking Ahead: Python Control
-   Brief introduction to using Python to implement these ROS 2 concepts in code.