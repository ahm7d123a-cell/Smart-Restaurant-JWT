package com.bua.smartRestraunt.controller;
import com.bua.smartRestraunt.service.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
@RequestMapping("/auth")
public class AuthController {
 private final AuthenticationManager manager; private final JwtService jwtService;
 public AuthController(AuthenticationManager manager,JwtService jwtService){this.manager=manager;this.jwtService=jwtService;}
 @PostMapping("/login")
 public Map<String,String> login(@RequestBody LoginRequest request){
  Authentication auth=manager.authenticate(new UsernamePasswordAuthenticationToken(request.username(),request.password()));
  String role=auth.getAuthorities().iterator().next().getAuthority().replace("ROLE_","");
  return Map.of("accessToken",jwtService.createToken(auth),"tokenType","Bearer","username",auth.getName(),"role",role);
 }
 public record LoginRequest(String username,String password){}
}
