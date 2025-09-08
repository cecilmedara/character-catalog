import { Controller, Post, Body, ValidationPipe } from '@nestjs/common';
import { CharactersService } from './characters.service';
import { CreateCharacterDto } from './dto/create-character.dto';

@Controller('characters')
export class CharactersController {
  constructor(private readonly charactersService: CharactersService) {}

  @Post()
  async create(@Body(ValidationPipe) createCharacterDto: CreateCharacterDto) {
    return this.charactersService.create(createCharacterDto);
  }
}