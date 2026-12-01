# Spring Boot

- [Sping Boot](#spring-boot)
  - [WebSocket Config](#websocket-config)
  - [WebSocket Controller](#websocket-controller)
  - [Message Class/Model](#message-class%2Fmodel)
  - [Message Repository](#message-repository)
  - [Message Service](#message-service)

## WebSocket Config

```java
// this package sets up communicsation between JSX and Java

package messengerpidgeon.Configuration; // package location

// springboot tools
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration // sets settings for the application by the class below
@EnableWebSocketMessageBroker // turns on websocket so react can send message to java
public class WebSocketConfiguration
        implements WebSocketMessageBrokerConfigurer { // using methods from websokcets tools

    @Override // providing our own adjustment to the tools in websocket
    public void configureMessageBroker( // this method sets up routes used for our messages(UI -> Java -> mongoDB)
            MessageBrokerRegistry registry) {

        registry.enableSimpleBroker("/topic"); // this would allow messages be sent to other users, but for now not important
        registry.setApplicationDestinationPrefixes("/app"); // this route connects react to Java
    }

    @Override
    public void registerStompEndpoints(
            StompEndpointRegistry registry) { // creates connection address

        registry.addEndpoint("/ws").setAllowedOrigins("http://localhost:5173"); // the address used to connect the route
    }
}
```

## WebSocket Controller

```java
// this portion takes data from UI and brings it to Java

package messengerpidgeon.controller; // package location

import messengerpidgeon.model.Message;
import messengerpidgeon.service.MessageService; // accessing MessageService class

import java.util.List;

// Allows us to use springboots tools
import org.springframework.messaging.handler.annotation.MessageMapping; // tells springboot where each message should go in our method
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller; // lets springboot create and manage this controller to receive messages

@Controller
public class WebSocketMessageController {

  private final MessageService service; // empty variable

  public WebSocketMessageController(MessageService service) { // constructor for our controller
    this.service = service;
  }

  // This function is called on initail startup of frontend for messages on db
  @MessageMapping("/chat.sync")
  @SendTo("/topic/messages")
  public List<Message> getInitial() {
    return service.getAllMessages();
  }

  @MessageMapping("/chat.send") // starts method below when react sends mesaage
  @SendTo("/topic/messages") // Added this to update frontend in realtime
  public List<Message> receiveMessage(Message message) {
    service.saveMessage(message); // receives data and gives a temp username
    return service.getAllMessages();
  }
}
```

## Message Class/Model

```java
// this package controls our message attributes and methods to retrive data

package messengerpidgeon.model;

import java.time.Instant; // import tool to read exact time message is sent

// import springboot built in tools
import org.springframework.data.annotation.Id; // let us create an ID for each message
import org.springframework.data.mongodb.core.mapping.Document; // tells java we want to store this data into mongDB

@Document(collection = "messages") // saying we want to store mesage into mongoDB
public class Message {

  @Id // tells java we are making an ID for easch message using these attributes
  private String id; // attributes for Json file

  private String username;
  private String message;
  private Instant timestamp;

  public Message() {
  } // message constructor

  public Message(String username, String message) { // creating constructor and storing information into it
    this.username = username;
    this.message = message;
    this.timestamp = Instant.now();
  }

  // these methods allows us to have a "get" function and retrieve information
  // from mongoDB
  public String getId() {
    return id;
  }

  public String getUsername() {
    return username;
  }

  public void setUsername(String username) {
    this.username = username;
  }

  public String getMessage() {
    return message;
  }

  public void setMessage(String message) {
    this.message = message;
  }

  public Instant getTimestamp() {
    return timestamp;
  }
}
```

## Message Repository

```java
package messengerpidgeon.repository;

import messengerpidgeon.model.Message;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface MessageRepository
        extends MongoRepository<Message, String> {
}
```

## Message Service

```java
// this package controls whether our message is valid or not(like ensuring every message has a username or message does not exceed certain length)

package messengerpidgeon.service; // package location

// import classes to use
import messengerpidgeon.model.Message;
import messengerpidgeon.repository.MessageRepository;

// springboot tools
import org.springframework.stereotype.Service;

import java.util.List;

@Service // this portion creates and manages Message service opbjects
public class MessageService {

  private final MessageRepository repository; // variable holds our mongoDB repository

  public MessageService(MessageRepository repository) { // constructor that stores repository object provided by
                                                        // springboot
    this.repository = repository;
  }

  public Message saveMessage( // save message method that ensures our message is valid and saves it
      Message messageRecieved) {
    String username = messageRecieved.getUsername();
    String text = messageRecieved.getMessage();

    if (username == null || username.isBlank() // if statement that catches an invalid username and text
        || username.length() > 50
        || text == null || text.isBlank()
        || text.length() > 1000) {

      throw new IllegalArgumentException(
          "Invalid username or message");
    }

    Message message = new Message(username, text); // creats a new message object

    return repository.save(message);
  }

  public List<Message> getAllMessages() { // method to get all messages from mongoDB
    return repository.findAll();
  }
}
```
