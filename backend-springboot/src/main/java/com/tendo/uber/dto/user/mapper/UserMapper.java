package com.tendo.uber.dto.user.mapper;

import com.tendo.uber.config.APIConfig;
import com.tendo.uber.dto.role.RoleDTO;
import com.tendo.uber.dto.user.UserResponse;
import com.tendo.uber.models.Role;
import com.tendo.uber.models.User;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class UserMapper {
    public UserResponse toUserResponse(User user, List<Role> roles){

        List<RoleDTO> rolesDTOs = roles.stream()
                .map(role -> new RoleDTO(role.getId(), role.getName(), role.getImage(), role.getRoute()))
                .toList();

        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setName(user.getName());
        response.setLastname(user.getLastname());
        response.setPhone(user.getPhone());
        response.setEmail(user.getEmail());
        response.setRoles(rolesDTOs);

        if (user.getImage() != null){
            String imageUrl = APIConfig.BASE_URL + user.getImage();
            response.setImage(imageUrl);
        }
        return response;
    }
}
