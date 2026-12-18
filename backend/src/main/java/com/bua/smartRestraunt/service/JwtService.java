package com.bua.smartRestraunt.service;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
@Service
public class JwtService {
 private final JwtEncoder encoder;
 public JwtService(JwtEncoder encoder){this.encoder=encoder;}
 public String createToken(Authentication authentication){
  Instant now=Instant.now();
  String role=authentication.getAuthorities().iterator().next().getAuthority().replace("ROLE_","");
  JwtClaimsSet claims=JwtClaimsSet.builder().subject(authentication.getName()).claim("role",role).issuedAt(now).expiresAt(now.plus(1,ChronoUnit.HOURS)).build();
  return encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(),claims)).getTokenValue();
 }
}
