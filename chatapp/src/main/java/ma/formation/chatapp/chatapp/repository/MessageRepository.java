package ma.formation.chatapp.chatapp.repository;

import ma.formation.chatapp.chatapp.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findTop100ByOrderByTimestampDesc();
    List<Message> findAllByOrderByTimestampAsc();
}