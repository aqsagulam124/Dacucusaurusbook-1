---
id: python-for-ros
title: 'Python Agents to ROS Control'
sidebar_label: '2. Python for ROS'
---

# Chapter 2: Python Agents to ROS 2 Control

## 1. Introduction to `rclpy`

### 1.1 Why Python for ROS 2?

Python has become an indispensable language in robotics and AI due to its simplicity, readability, and vast ecosystem of libraries. For ROS 2 development, Python offers several compelling advantages:

*   **Ease of Use and Rapid Prototyping**: Python's straightforward syntax allows developers to quickly implement and test ideas. This is invaluable during the initial phases of robot behavior development, where iterating on concepts is key.
*   **Extensive Libraries for AI and Data Science**: Python boasts powerful libraries like NumPy, SciPy, TensorFlow, PyTorch, and OpenCV. These are critical for integrating advanced AI algorithms, machine learning models, and complex data processing pipelines directly into your robot's ROS 2 stack.
*   **Community and Support**: A large and active community means abundant resources, tutorials, and third-party packages are available, accelerating development.

While Python excels in these areas, it's important to understand its trade-offs compared to C++ (`rclcpp`). C++ generally offers better performance for computationally intensive tasks and low-level hardware control, making it often preferred for critical, real-time control loops or device drivers. Python, however, remains excellent for higher-level logic, user interfaces, and AI integration.

### 1.2 `rclpy` Basics: The Python Client Library

`rclpy` is the official Python client library for ROS 2. It provides the Python API to interact with the underlying ROS 2 graph and its communication mechanisms (Nodes, Topics, Services, Actions). Using `rclpy`, Python programs can become full-fledged ROS 2 nodes, communicating seamlessly with other nodes written in any language supported by ROS 2 (like C++).

`rclpy` abstracts away the complexities of the DDS communication layer, allowing you to focus on your robot's logic. If you're familiar with ROS 1, `rclpy` is the successor to `rospy`. While `rospy` was tightly coupled with Python 2, `rclpy` is built for Python 3 and leverages modern Python features like `asyncio` for asynchronous operations, which makes it more robust and efficient.

## 2. Implementing a ROS 2 Node in Python

The foundation of any ROS 2 application in Python is the `Node` class. This class provides the basic structure and methods for your Python program to function as a participant in the ROS 2 graph.

### 2.1 The Node Class

To create a ROS 2 node in Python, you typically perform the following steps:

1.  **Import `rclpy`**: This brings in the necessary ROS 2 functionalities.
2.  **Import `Node`**: From `rclpy.node`.
3.  **Initialize `rclpy`**: Before you can create any nodes or use other `rclpy` features, you must initialize the ROS 2 client library.
4.  **Create a `Node` instance**: Instantiate the `Node` class, giving your node a unique name.
5.  **Spin the node**: This is where your node's work happens. `rclpy.spin()` keeps your node alive, allowing it to process callbacks (e.g., received messages, service requests, action goals) and communicate with other nodes.
6.  **Shutdown `rclpy`**: Once your node is no longer needed, you gracefully shut down the client library.

### 2.2 Conceptual Example: Minimal Node

Let's imagine a conceptual `hello_humanoid_node`. This node doesn't do much yet, but it demonstrates the basic structure:

```python
# (Conceptual) Import necessary ROS 2 libraries
# import rclpy
# from rclpy.node import Node

# (Conceptual) Define a class for your node
class HelloHumanoidNode: # (Conceptual) inherits from Node
    def __init__(self):
        # (Conceptual) Initialize the ROS 2 node with a name
        # super().__init__('hello_humanoid_node')
        pass # Placeholder for conceptual example

    def run(self):
        # (Conceptual) This method would contain the node's main logic
        # For now, it might just print a message periodically
        # self.get_logger().info('Hello, Humanoid World!')
        pass # Placeholder for conceptual example

def main():
    # (Conceptual) Initialize rclpy client library
    # rclpy.init()

    # (Conceptual) Create an instance of the node
    # node = HelloHumanoidNode()

    # (Conceptual) Spin the node (keep it running and processing events)
    # rclpy.spin(node)

    # (Conceptual) Destroy the node (clean up resources)
    # node.destroy_node()

    # (Conceptual) Shutdown rclpy client library
    # rclpy.shutdown()

if __name__ == '__main__':
    main()
```

This conceptual example highlights that even the simplest ROS 2 node requires initialization, instantiation, and a mechanism to keep it running to process events. The actual Python code would fill in the commented-out `rclpy` functions.

## 3. Publishers and Subscribers in Python

The publisher-subscriber model is fundamental for streaming data in ROS 2. `rclpy` makes it straightforward to create both publishers and subscribers in Python.

### 3.1 Creating a Publisher

To create a publisher, your node needs to:
1.  **Import Message Types**: You'll need the Python class for the specific ROS message type you intend to publish (e.g., `String` from `std_msgs.msg`, `JointState` from `sensor_msgs.msg`).
2.  **Instantiate a `Publisher`**: Call your node's `create_publisher()` method, providing the message type, the topic name, and a Quality of Service (QoS) profile.
3.  **Publish Messages**: Use the publisher's `publish()` method to send messages to the topic, typically within a timer callback or a loop.

### 3.2 Creating a Subscriber

To create a subscriber, your node needs to:
1.  **Import Message Types**: Just like with publishers, you need the message type for the data you expect to receive.
2.  **Define a Callback Function**: This function will be executed every time your subscriber receives a new message. It takes the received message as its argument.
3.  **Instantiate a `Subscriber`**: Call your node's `create_subscription()` method, providing the message type, the topic name, the callback function, and a QoS profile.

### 3.3 Humanoid Example: Joint Command Publisher

Consider a scenario where a humanoid robot's high-level AI decides it needs to move its left arm to a specific configuration.

*   **Scenario**: A `left_arm_ai_node` (Python) determines the target joint positions for the left arm.
*   **Publisher**: The `left_arm_ai_node` creates a publisher for `sensor_msgs.msg.JointState` messages on a topic like `/left_arm_commands`. It then publishes messages containing the desired joint names and positions.
*   **Subscriber**: A `left_arm_controller_node` (which could be implemented in Python or C++) subscribes to `/left_arm_commands`. Its callback function receives these messages and translates the desired joint positions into specific motor commands for the physical actuators.

This Python-based `left_arm_ai_node` effectively acts as a command center, sending instructions to the robot's arm controller.

**(Conceptual diagram: `left_arm_ai_node` (Python) publishes `JointState` messages to `/left_arm_commands` (Topic). `left_arm_controller_node` subscribes to `/left_arm_commands`.)**

## 4. Services: Client and Server Implementation in Python

Services provide a synchronous, request-response communication pattern. `rclpy` allows you to implement both the server (responder) and client (requester) sides in Python.

### 4.1 Implementing a Service Server

To implement a service server in Python:
1.  **Import Service Types**: You'll need the service definition (request and response types).
2.  **Define a Callback Function**: This function takes the request message as an argument and returns the response message. This is where your service's logic resides.
3.  **Instantiate a `Service`**: Call your node's `create_service()` method, providing the service type, the service name, and the callback function.

### 4.2 Implementing a Service Client

To implement a service client in Python:
1.  **Import Service Types**: The same service definition used by the server.
2.  **Instantiate a `Client`**: Call your node's `create_client()` method, providing the service type and the service name.
3.  **Send a Request**: Create a request message, fill its fields, and then call the client's `call()` method (often asynchronously) to send the request and await the response.

### 4.3 Humanoid Example: Mode Change Service

Humanoid robots often have different operational modes (e.g., a "walking" mode, a "balancing" mode, a "manipulation" mode). Switching between these modes might involve configuring various controllers and behaviors.

*   **Scenario**: A `task_planner_node` needs to instruct the humanoid robot to switch from its current mode to a "balancing" mode after completing a walk.
*   **Service Server**: A `humanoid_mode_manager_node` (Python) offers a service named `/set_robot_mode` which takes a `SetMode.Request` (e.g., containing a `mode_name` string) and returns a `SetMode.Response` (e.g., `success` boolean). The server's callback function would handle the logic for transitioning modes.
*   **Client**: The `task_planner_node` (Python) acts as a client. It creates a `SetMode.Request` with `mode_name='balancing_mode'`, calls the `/set_robot_mode` service, and waits for the response before proceeding to its next task.

**(Conceptual diagram: `task_planner_node` (Python Client) sends `SetMode.Request` to `/set_robot_mode` (Service). `humanoid_mode_manager_node` (Python Server) responds with `SetMode.Response`.)**

## 5. Actions: Goal-Oriented Tasks in Python

Actions are ideal for complex, long-running tasks where you need to send a goal, monitor progress, and eventually receive a final result. `rclpy` provides robust support for implementing both action servers and clients in Python.

### 5.1 Implementing an Action Server

An action server manages the execution of a long-running task. In Python, an action server typically:
1.  **Instantiates an Action Server**: Using `create_action_server()`.
2.  **Handles Goal Requests**: Defines a callback for when a new goal is received.
3.  **Provides Feedback**: Periodically publishes feedback messages during goal execution.
4.  **Sets a Result**: Publishes the final outcome of the goal.
5.  **Manages Preemption**: Allows the client to cancel an ongoing goal.

### 5.2 Implementing an Action Client

An action client is responsible for requesting an action. In Python, an action client typically:
1.  **Instantiates an Action Client**: Using `create_action_client()`.
2.  **Sends a Goal**: Sends a goal message to the action server.
3.  **Receives Feedback**: Processes periodic feedback messages from the server.
4.  **Receives Result**: Processes the final result message.
5.  **Requests Preemption**: Can send a cancellation request to the action server.

### 5.3 Humanoid Example: Complex Gait Action

Consider a humanoid robot needing to perform a complex maneuver like climbing a flight of stairs. This involves precise coordination, continuous adjustments, and takes a measurable amount of time.

*   **Scenario**: A `high_level_planner_node` instructs the humanoid to climb a specific flight of stairs.
*   **Action Server**: A `stair_climb_action_server` (Python) is implemented. It receives `StairClimb.Goal` messages (e.g., containing `num_steps`), and then controls the robot's legs, balance, and body posture to ascend the stairs.
*   **Client**: The `high_level_planner_node` (Python) sends a `StairClimb.Goal` to the `/stair_climb` action server.
*   **Feedback**: As the robot climbs, the `stair_climb_action_server` sends `StairClimb.Feedback` messages (e.g., `steps_completed`, `current_height_gained`) back to the `high_level_planner_node`, allowing it to monitor progress.
*   **Result**: Once the top of the stairs is reached (or if an error occurs), the `stair_climb_action_server` sends a `StairClimb.Result` message (e.g., `success=True` or `failure_reason='slipped_on_step'`) to the client.

**(Conceptual diagram: `high_level_planner_node` (Python Client) sends `StairClimb.Goal` to `/stair_climb` (Action). `stair_climb_action_server` (Python Server) sends `StairClimb.Feedback` messages, then `StairClimb.Result`.)**

## 6. Message Pipelines for Robotic Limbs and Sensors

Understanding how individual ROS 2 communication mechanisms (`rclpy` nodes) come together to form complete data pipelines is crucial for building functional robots.

### 6.1 End-to-End Communication Flow

Building an end-to-end communication flow means tracing the data from its origin (e.g., a sensor) through processing and decision-making (e.g., AI logic) to its final destination (e.g., a motor command).

### 6.2 Data Flow from Sensor to AI

Consider a camera sensor on a humanoid robot used for object detection:
1.  **Sensor Driver Node**: A `camera_driver_node` (e.g., written in C++ for performance) publishes raw camera images to the `/camera/image_raw` topic.
2.  **Image Processing Node**: An `object_detector_node` (Python, leveraging libraries like OpenCV and TensorFlow/PyTorch) subscribes to `/camera/image_raw`. It processes these images, identifies objects, and then publishes structured messages (e.g., `bounding_boxes`, `object_labels`) to a new topic, `/objects_detected`.
3.  **AI Logic Node**: A `high_level_ai_node` (Python) subscribes to `/objects_detected`. This node makes decisions based on the detected objects, such as whether to pick one up or navigate around it.

**(Conceptual diagram: `camera_driver_node` -> `/camera/image_raw` (Topic) -> `object_detector_node` (Python) -> `/objects_detected` (Topic) -> `high_level_ai_node` (Python))**

### 6.3 AI Decision to Motor Control

Following the AI's decision, the pipeline continues to control the robot's actions:
1.  **AI Logic Node**: The `high_level_ai_node` decides the robot should move its right arm. It calculates the desired joint angles for the arm.
2.  **Command Publisher**: The `high_level_ai_node` publishes these desired joint angles to a topic like `/right_arm/joint_commands`.
3.  **Low-Level Controller Node**: A `right_arm_controller_node` (Python or C++) subscribes to `/right_arm/joint_commands`. It processes these commands and sends them to the physical actuators in the robot's arm, causing it to move.

**(Conceptual diagram: `high_level_ai_node` (Python) -> `/right_arm/joint_commands` (Topic) -> `right_arm_controller_node` -> Physical Robot Arm Actuators)**

These examples illustrate how Python nodes, through `rclpy`, can form critical links in the complex chain of robot perception, cognition, and action.

## 7. Summary & Next Steps

### 7.1 Chapter Recap

In this chapter, we delved into the practical aspects of implementing ROS 2 functionalities using Python and the `rclpy` library. We covered:
*   The benefits of using Python for rapid prototyping and AI integration in ROS 2.
*   The fundamental structure of a ROS 2 node in Python.
*   How to create `rclpy` publishers and subscribers for asynchronous data streaming.
*   The implementation of `rclpy` service clients and servers for synchronous request-response interactions.
*   Building `rclpy` action clients and servers for complex, long-running, goal-oriented tasks.
*   Understanding how these individual communication mechanisms integrate to form complete message pipelines, from sensor input to AI decision-making and motor control for robotic limbs and sensors.

You now have a solid understanding of how to implement the ROS 2 communication concepts discussed in Chapter 1 using Python.

### 7.2 What's Next?

With your Python agent ready to communicate via ROS 2, the next crucial step is to define the physical structure of your humanoid robot. In Chapter 3, "URDF for Humanoid Structures", we will explore the Unified Robot Description Format (URDF). You'll learn how to model the robot's links, joints, and kinematic chains, which is essential for accurate simulation, visualization, and control.