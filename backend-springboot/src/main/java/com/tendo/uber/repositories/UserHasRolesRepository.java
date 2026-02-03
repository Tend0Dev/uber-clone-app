package com.tendo.uber.repositories;

import com.tendo.uber.models.UserHasRoles;
import com.tendo.uber.models.id.UserRoleId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserHasRolesRepository extends JpaRepository<UserHasRoles, UserRoleId> {
}
