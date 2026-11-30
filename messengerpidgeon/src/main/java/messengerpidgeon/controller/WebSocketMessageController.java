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
