# Module 1, Chapter 2: Python Agents to ROS 2 Control - Outline

## 1. Introduction to `rclpy`

### 1.1 Why Python for ROS 2?
-   Ease of use, rapid prototyping
-   Extensive libraries for AI and data science
-   Trade-offs with C++ (`rclcpp`)

### 1.2 `rclpy` Basics: The Python Client Library
-   Role of `rclpy` in interacting with the ROS 2 graph
-   Differences from `rospy` (ROS 1 Python client)

## 2. Implementing a ROS 2 Node in Python

### 2.1 The Node Class
-   Creating a basic `Node` object
-   Initializing and spinning the node

### 2.2 Conceptual Example: Minimal Node
-   A Python script that creates and runs a simple node
-   (No actual code, just explanation of steps)

## 3. Publishers and Subscribers in Python

### 3.1 Creating a Publisher
-   Importing message types
-   Instantiating a `Publisher`
-   Publishing messages at a regular interval

### 3.2 Creating a Subscriber
-   Instantiating a `Subscriber`
-   Defining a callback function for received messages

### 3.3 Humanoid Example: Joint Command Publisher
-   **Scenario**: A high-level AI decides a humanoid robot should move its left arm.
-   **Publisher**: A 'left_arm_ai_node' publishes `sensor_msgs/JointState` messages (or similar command messages) to a `/left_arm_commands` topic.
-   **Subscriber**: A 'left_arm_controller_node' (Python) subscribes to `/left_arm_commands` and translates them into motor signals.
-   (Conceptual example flow)

## 4. Services: Client and Server Implementation in Python

### 4.1 Implementing a Service Server
-   Defining a service callback function
-   Instantiating a `Service` server

### 4.2 Implementing a Service Client
-   Creating a `Client` for a service
-   Sending a request and receiving a response

### 4.3 Humanoid Example: Mode Change Service
-   **Scenario**: A humanoid robot needs to switch between 'walking_mode' and 'balancing_mode'.
-   **Service**: A 'humanoid_mode_manager_node' offers a service `/set_robot_mode` which takes a `mode` string.
-   **Client**: A 'task_planner_node' calls `/set_robot_mode` with the desired mode.
-   (Conceptual example flow)

## 5. Actions: Goal-Oriented Tasks in Python

### 5.1 Implementing an Action Server
-   Handling goal requests
-   Sending feedback
-   Setting a result

### 5.2 Implementing an Action Client
-   Sending an action goal
-   Receiving feedback and a final result

### 5.3 Humanoid Example: Complex Gait Action
-   **Scenario**: The robot needs to execute a complex, long-duration gait (e.g., climb stairs).
-   **Action Server**: A 'stair_climb_action_server' is implemented in Python to manage the bipedal locomotion for stair climbing.
-   **Client**: A 'high_level_planner_node' sends a `StairClimb.Goal` to trigger the behavior.
-   (Conceptual example flow)

## 6. Message Pipelines for Robotic Limbs and Sensors

### 6.1 End-to-End Communication Flow
-   From raw sensor data to perception
-   From AI decision to motor command

### 6.2 Data Flow from Sensor to AI
-   Sensor driver node (e.g., `camera_node`) publishes raw image (Topic)
-   Image processing node (e.g., `object_detector_node`) subscribes, processes, publishes detected objects (Topic)
-   AI logic node subscribes to detected objects to make decisions

### 6.3 AI Decision to Motor Control
-   AI logic node publishes desired joint angles (Topic)
-   Low-level controller node subscribes and sends commands to actuators

## 7. Summary & Next Steps

### 7.1 Chapter Recap
-   How `rclpy` enables Python-based ROS 2 development.
-   Practical implementation of Nodes, Publishers, Subscribers, Services, and Actions.
-   Understanding end-to-end data pipelines for humanoid control.

### 7.2 What's Next?
-   Introduction to defining robot structures using URDF.
